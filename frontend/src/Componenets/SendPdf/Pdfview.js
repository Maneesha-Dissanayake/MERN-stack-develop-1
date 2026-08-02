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
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-8">

  <div className="bg-white shadow-xl rounded-xl p-6">

    {props.pdfFile ? (
      <Document
        file={props.pdfFile}
        onLoadSuccess={onDocumentLoadSuccess}
      >
        <Page
          pageNumber={pageNumber}
          renderTextLayer={false}
          renderAnnotationLayer={false}
        />
      </Document>
    ) : (
      <p className="text-red-500">No PDF file to display</p>
    )}

  </div>

  <div className="flex items-center gap-4 mt-6">

    <button
      disabled={pageNumber <= 1}
      onClick={() => setPageNumber(pageNumber - 1)}
      className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
    >
      Previous
    </button>

    <p className="font-semibold">
      Page {pageNumber} of {numPages}
    </p>

    <button
      disabled={pageNumber >= numPages}
      onClick={() => setPageNumber(pageNumber + 1)}
      className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
    >
      Next
    </button>

  </div>

</div>
  )
}

export default Pdfview
