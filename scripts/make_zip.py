import os,zipfile
root = r"C:\Escritorio\Proyectos_2025\Foodex\ProyectoIntegrado_Front"
zip_path = r"C:\Escritorio\Proyectos_2025\Foodex\ProyectoIntegrado_Front_demo.zip"
excludes = {'node_modules','.git','venv'}
with zipfile.ZipFile(zip_path,'w',zipfile.ZIP_DEFLATED) as z:
    for dirpath,dirnames,filenames in os.walk(root):
        rel = os.path.relpath(dirpath, root)
        if rel == '.':
            parts = []
        else:
            parts = rel.split(os.sep)
        if parts and parts[0] in excludes:
            continue
        if any(p in excludes for p in parts):
            continue
        for f in filenames:
            fp = os.path.join(dirpath,f)
            arcname = os.path.join(rel, f) if rel != '.' else f
            z.write(fp, arcname)
print('ZIP creado:', zip_path)
