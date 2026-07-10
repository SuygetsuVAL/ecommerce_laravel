import zipfile
import re
import os

docx_files = ['MODUL 1 LARAVEL 11.docx', 'MODUL 2 LARAVEL 11.docx', 'MODUL 3 LARAVEL 11.docx']

for docx_path in docx_files:
    if not os.path.exists(docx_path):
        continue
    with zipfile.ZipFile(docx_path) as docx:
        try:
            xml_content = docx.read('word/document.xml').decode('utf-8')
            print(f"--- File: {docx_path} ---")
            for word in ['category', 'image', 'stock', 'images', 'flash', 'sale']:
                count = len(re.findall(word, xml_content, re.IGNORECASE))
                print(f"  Keyword '{word}': {count} occurrences")
        except Exception as e:
            print(f"Error reading {docx_path}: {e}")
