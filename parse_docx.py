import zipfile
import xml.etree.ElementTree as ET
import os
import sys

if len(sys.argv) < 2:
    print("Usage: python parse_docx.py <docx_filename>")
    sys.exit(1)

filename = sys.argv[1]
docx_path = f'Materi/{filename}'
if not os.path.exists(docx_path):
    print(f"File {docx_path} not found.")
    sys.exit(1)

base_name = os.path.splitext(filename)[0].replace(" ", "_")
output_path = f'Materi/{base_name}.md'

with zipfile.ZipFile(docx_path) as docx:
    xml_content = docx.read('word/document.xml')
    try:
        rels_content = docx.read('word/_rels/document.xml.rels')
    except KeyError:
        rels_content = None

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
    if child.tag.endswith('}p'):
        p_text = get_paragraph_text(child)
        if p_text:
            markdown_lines.append(p_text)
    elif child.tag.endswith('}tbl'):
        rows = child.findall('w:tr', namespaces)
        for row in rows:
            row_text = []
            cells = row.findall('w:tc', namespaces)
            for cell in cells:
                cell_paragraphs = cell.findall('w:p', namespaces)
                cell_text = " ".join(get_paragraph_text(p) for p in cell_paragraphs).strip()
                row_text.append(cell_text)
            markdown_lines.append(" | ".join(row_text))

with open(output_path, 'w', encoding='utf-8') as f:
    f.write("\n\n".join(markdown_lines))

print(f"Generated {output_path} successfully!")
