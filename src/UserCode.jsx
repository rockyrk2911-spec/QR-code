import React, { useState } from 'react'

export const UserCode = () => {
    const[img,setImg] = useState('');
    const[loading, setLoading] = useState(false);
    const[qrData, setQrData]=useState('Rocky');
    const[qrSize, setQrSize] = useState('150')

    async function generateQR() {
        setLoading(true);
        try{
            const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;
            setImg(url);
        }catch(error){
            console.error('Error generating QR code');

        }finally{
            setLoading(false)
        }
        
    };
    
    function downlodeQR(){
        fetch(img)
        .then((response)=> response.blob())
        .then((blob)=>{
            const link =document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download='qrcode.png';
            document.body.appendChild(link)
            link.click();
            document.body.removeChild(link)
        }).catch((error)=>{
            console.error("Error downloding QR code",error)
        });

    }
  return (
    <div className='app-container'>
        <h1>QR CODE GENERATER</h1>
        {loading && <p>Please wait...</p>}
        {img && <img src={img} className='qr-code-image' />}
        <div>
            <label htmlFor="dataInput" className='input-label'> Data for QR code :</label>
            <input type="text" id='dataInput' value={qrData} placeholder='Enter data for QR code' onChange={(e)=> setQrData(e.target.value)}/> 

            <label htmlFor="sizeInput"className='input-label'>QR code Image size (e.g.,150) :</label>
            <input type="text" id='sizeInput' value={qrSize} placeholder='Enter image size' onChange={(e)=> setQrSize(e.target.value)} /> 

            <button className='qr-generate' onClick={generateQR} disabled={loading}>Generate QR code</button>
            <button className='qr-downlode' onClick={downlodeQR}>Downlode QR code</button>

        </div>
        <p className='footer'>Designed by <a href="">RockyRK</a></p>
    </div>
  )
}
