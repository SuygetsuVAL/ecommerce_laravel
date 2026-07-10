import zipfile
import os

docx_path = 'MODUL 1 LARAVEL 11.docx'
output_dir = 'extracted_media'
os.makedirs(output_dir, exist_ok=True)

print(f"Opening {docx_path} to check for media...")
with zipfile.ZipFile(docx_path) as docx:
    media_files = [f for f in docx.namelist() if f.startswith('word/media/')]
    print(f"Found {len(media_files)} media files.")
    
    for mf in media_files:
        filename = os.path.basename(mf)
        dest_path = os.path.join(output_dir, filename)
        with open(dest_path, 'wb') as out_f:
            out_f.write(docx.read(mf))
        print(f"Extracted: {filename} ({os.path.getsize(dest_path)} bytes)")
