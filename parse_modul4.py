import zipfile
import xml.etree.ElementTree as ET
import os

docx_path = 'Materi/MODUL 4 LARAVEL 11.docx'
media_output_dir = 'Materi/extracted_media_4'
os.makedirs(media_output_dir, exist_ok=True)

with zipfile.ZipFile(docx_path) as docx:
    xml_content = docx.read('word/document.xml')
    try:
        rels_content = docx.read('word/_rels/document.xml.rels')
    except KeyError:
        rels_content = None

    # Extract all media files
    media_files = [f for f in docx.namelist() if f.startswith('word/media/')]
    for mf in media_files:
        filename = os.path.basename(mf)
        dest_path = os.path.join(media_output_dir, filename)
        with open(dest_path, 'wb') as out_f:
            out_f.write(docx.read(mf))

# Parse relationships if they exist
rel_map = {}
if rels_content:
    rels_root = ET.fromstring(rels_content)
    namespaces_rels = {'rel': 'http://schemas.openxmlformats.org/package/2006/relationships'}
    for rel in rels_root.findall('.//rel:Relationship', namespaces_rels):
        rid = rel.get('Id')
        target = rel.get('Target')
        if target.startswith('media/'):
            target = os.path.basename(target)
        rel_map[rid] = target

# Parse main document
root = ET.fromstring(xml_content)
namespaces = {
    'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main',
    'a': 'http://schemas.openxmlformats.org/drawingml/2006/main',
    'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships',
    'wp': 'http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing'
}

markdown_lines = []

def get_paragraph_text(paragraph_node):
    text = ""
    # Check style
    pPr = paragraph_node.find('w:pPr', namespaces)
    if pPr is not None:
        pStyle = pPr.find('w:pStyle', namespaces)
        if pStyle is not None:
            style_val = pStyle.get('{http://schemas.openxmlformats.org/wordprocessingml/2006/main}val')
            if style_val and ('Heading' in style_val or style_val.startswith('Heading')):
                level_str = ''.join(c for c in style_val if c.isdigit())
                level = int(level_str) if level_str else 1
                text += '#' * level + ' '
                
    runs = paragraph_node.findall('w:r', namespaces)
    for run in runs:
        rPr = run.find('w:rPr', namespaces)
        bold = False
        italic = False
        if rPr is not None:
            if rPr.find('w:b', namespaces) is not None:
                bold = True
            if rPr.find('w:i', namespaces) is not None:
                italic = True
                
        texts = run.findall('w:t', namespaces)
        run_text = "".join(t.text for t in texts if t.text)
        if run_text:
            if bold and italic:
                run_text = f"***{run_text}***"
            elif bold:
                run_text = f"**{run_text}**"
            elif italic:
                run_text = f"*{run_text}*"
            text += run_text
            
    return text.strip()

body = root.find('w:body', namespaces)

for child in body:
    if child.tag.endswith('}p'): # Paragraph
        p_text = get_paragraph_text(child)
        
        # Check if this paragraph contains a drawing (image)
        drawings = child.findall('.//w:drawing', namespaces)
        image_markdowns = []
        for drawing in drawings:
            blips = drawing.findall('.//a:blip', namespaces)
            for blip in blips:
                embed_id = blip.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}embed')
                if embed_id in rel_map:
                    img_name = rel_map[embed_id]
                    image_markdowns.append(f"![{img_name}](extracted_media_4/{img_name})")
        
        if p_text:
            markdown_lines.append(p_text)
        for img_md in image_markdowns:
            markdown_lines.append(img_md)
            
    elif child.tag.endswith('}tbl'): # Table
        rows = child.findall('w:tr', namespaces)
        for row in rows:
            row_text = []
            cells = row.findall('w:tc', namespaces)
            for cell in cells:
                cell_paragraphs = cell.findall('w:p', namespaces)
                cell_text = " ".join(get_paragraph_text(p) for p in cell_paragraphs).strip()
                
                # Check for drawings inside cells
                drawings = cell.findall('.//w:drawing', namespaces)
                for drawing in drawings:
                    blips = drawing.findall('.//a:blip', namespaces)
                    for blip in blips:
                        embed_id = blip.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}embed')
                        if embed_id in rel_map:
                            img_name = rel_map[embed_id]
                            cell_text += f" ![{img_name}](extracted_media_4/{img_name})"
                
                row_text.append(cell_text)
            markdown_lines.append(" | ".join(row_text))

output_path = 'Materi/MODUL_4_LARAVEL_11.md'
with open(output_path, 'w', encoding='utf-8') as f:
    f.write("\n\n".join(markdown_lines))

print(f"Generated {output_path} successfully!")
