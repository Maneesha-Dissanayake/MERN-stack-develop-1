import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';



pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();




function Pdfview(props) {
     const [numPages, setNumPages] = useState();
  const [pageNumber, setPageNumber] = useState(1);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  return (
    <div>
        {props.pdfFile ? (
          <Document file={props.pdfFile} onLoadSuccess={onDocumentLoadSuccess}>

            {Array.apply(null,Array(numPages))
            .map((x,i) => i+1)
            .map((page) => {
                return (
                    <Page
                    pageNumber={page}
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                    />
                );
            })}

            <Page pageNumber={pageNumber} />
          </Document>
        ) : (
          <p>No PDF file to display</p>
        )}
      <p>
        Page {pageNumber} of {numPages}
      </p>
    </div>
  )
}

export default Pdfview
