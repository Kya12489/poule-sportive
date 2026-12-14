import './DropBox.css'
import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import * as XLSX from 'xlsx';

function MyDropzone({ onCSV }) {
  const onDrop = useCallback(async (acceptedFiles) => {
    const f = acceptedFiles[0];
    if (!f) return;

    const buf = await f.arrayBuffer();
    const work = XLSX.read(buf);

    const donn = {};
    work.SheetNames.forEach((nom) => {
      donn[nom] = XLSX.utils.sheet_to_csv(work.Sheets[nom]);
    // Format CSV
  
    /*const donn = {};
    work.SheetNames.forEach((nom) => {
      const sheet = work.Sheets[nom];
      donn[nom] = {
        csv: XLSX.utils.sheet_to_csv(sheet),
        lignes: XLSX.utils.sheet_to_json(sheet, { defval: '' }),
      }*/
     // Format JSON
      });
    console.log(donn);
    if (onCSV) onCSV(donn);
  }, [onCSV]);

        const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
          onDrop,
          multiple: false,
          accept: {
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
            'application/vnd.ms-excel': ['.xls'],
          }, 
        });

        return (

        <div {...getRootProps({
              className: `dropzone ${isDragActive ? 'dropzone--active' : ''}`,
            })}>
          <input {...getInputProps()} />
            {isDragActive ? (
            <p>ICI</p>
          ) : (
          <p>Mets les fichiers ici ou click pour aller dans vous fichiers</p>
        )}
    </div>
  );
}

export default MyDropzone;