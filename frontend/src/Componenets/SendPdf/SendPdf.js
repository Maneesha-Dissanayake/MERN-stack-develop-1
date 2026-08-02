import React, {useState} from 'react';
import Nav from '../Nav/nav'
import axios from 'axios';
import { useEffect } from 'react';
import Pdfview from './Pdfview';
import { pdfjs } from 'react-pdf';



pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

function SendPdf() {
    const [title, setTitle] = useState('');
    const [file, setFile] = useState(null);
    const [allpdf, setAllpdf] = useState([]);
    const [pdfFile, setpdfFile] = useState(null);

    useEffect(() => {
        getpdf();
    }, []);

    const getpdf = async () => {
        const result = await axios.get("http://localhost:5000/getfile");
        console.log(result.data.data);
        setAllpdf(result.data.data);
    };

    const submitPdf = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('title', title);
        formData.append('pdf', file);
        console.log(title, file);
    

    try{
        const result = await axios.post("http://localhost:5000/uploadfile", formData, {
            headers: {"content-type": "multipart/form-data"}
        });
        console.log(result);

        if(result.data.status === 200) {
            alert("File uploaded successfully");
            getpdf();
        }else{
            alert("File upload failed");
        }    
    }catch(err){
        console.log(err);
        alert("Error uploading file"+err.message);
    };
  };
  const showPdf = (pdf) => {
    setpdfFile(`http://localhost:5000/files/${pdf}`);
  };
  return (
    <div>
        <Nav/>
        <h1>Send PDF Component</h1>
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <div className="w-full max-w-lg bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-center text-green-600 mb-6">
              Send PDF
            </h2>

            <form className="space-y-5" onSubmit={submitPdf}>
            
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Title
                </label>
                <input
                  type="text"
                  name="name"  
                  placeholder="Enter title"
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                    Upload PDF
                </label>
                <input
                  type="file"
                  name="pdf"
                  accept=".pdf"
                    onChange={(e) => setFile(e.target.files[0])}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />                
              </div>


              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition duration-300"
              >
                Register
              </button>
            </form>
          </div>
      </div>

<div>
  <h4>All PDF</h4>
  {allpdf == null ? "" : allpdf.map((data) => (
    <div key={data._id}>
      <h1>Title: {data.title}</h1>
      <button onClick={() => showPdf(data.pdf)}>View PDF</button>
    </div>
  ))}
</div>
<Pdfview pdfFile={pdfFile} />

    </div>
  )
};

export default SendPdf
