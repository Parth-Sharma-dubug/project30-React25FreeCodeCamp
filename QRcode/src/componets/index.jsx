import { useState } from 'react'

function QRCodeGenerator() {

    const [qrCode, setQrCode] = useState('')
    const [input, setInput] = useState('')

    function handleGenerateQrCode(){
        setQrCode(input)
        setInput('')
    }

    return (
        <div>
            <h1>QR code generator</h1>
            <div>
                <input onChange={(e)=>setInput(e.target.value)} type="text" name="qr-code" placeholder='enter your value here' />
                <button disabled={input && input.trim()!=='' ?false:true} onClick={handleGenerateQrCode}>Generator</button>
            </div>
            <div>
                <QRCode
                    id="qr-code-value"
                    value={qrCode}
                    size={400}
                    bgColor="#fff"
                />
            </div>
        </div>
    )
}

export default QRCodeGenerator
