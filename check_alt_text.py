import zipfile
import xml.etree.ElementTree as ET

docx_path = 'Materi/MODUL 4 LARAVEL 11.docx'
with zipfile.ZipFile(docx_path) as docx:
    xml_content = docx.read('word/document.xml')

root = ET.fromstring(xml_content)
namespaces = {
    'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main',
    'wp': 'http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing',
    'a': 'http://schemas.openxmlformats.org/drawingml/2006/main'
}

drawings = root.findall('.//w:drawing', namespaces)
print(f"Found {len(drawings)} drawings.")
for i, drawing in enumerate(drawings):
    # Find wp:docPr
    docPr = drawing.find('.//wp:docPr', namespaces)
    if docPr is not None:
        title = docPr.get('title')
        descr = docPr.get('descr')
        name = docPr.get('name')
        print(f"Drawing {i+1}: Name='{name}', Title='{title}', Description='{descr}'")
