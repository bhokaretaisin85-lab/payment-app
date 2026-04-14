import {useState} from "react"


function Payment() {
    const [number, setNumber] = useState('');
    const [month, setMonth] = useState('');
    const [year, setYear] = useState('');
    const [cvv, setCvc] = useState('');
    const payment =() => {
        const digits = number.replace(/\s/g, '');
        if(digits.length !== 16 || !/^\d+$/.test(digits)){
            alert('Please enter a valid card number');
            return;
        }
        if(!month || !year){
            alert('Please enter a valid expiry date');
            return;
        }
        if(cvv.length !== 3 || !/^\d+$/.test(cvv)){
            alert('Please enter a valid CVV');
            return;
        }
        alert('Payment successful');

    }

    return (   
        <div className="form">
            <div className="card">

                <div className="header">
                    <h2>Card Details</h2>
                    <div className="logo">
                    <img src="https://pngimg.com/d/visa_PNG28.png"/>
                </div>
                </div>
                
                <label>Your Card Number</label>
                <input type="text" placeholder="Card Number" value={number} onChange={(e) => setNumber(e.target.value)}/>
                <div className="expiry">
                    <div className="month">
                        <label>Expiry Date</label>
                        <div className="selects">
                        <select value={month} onChange={(e) => setMonth(e.target.value)}>
                        <option value="">Month</option>
                        <option>01</option><option>02</option><option>03</option>
                        <option>04</option><option>05</option><option>06</option>
                        <option>07</option><option>08</option><option>09</option>
                        <option>10</option><option>11</option><option>12</option>
                        </select> 
                        
                         <select value={year} onChange={(e) => setYear(e.target.value)}>
                             <option value="">Year</option>
                            <option>2021</option> <option>2022</option>
                            <option>2023</option><option>2024</option>
                            <option>2025</option><option>2026</option>
                        </select>
                 
                
                    </div>
                  </div>  
                  <div className="cvv">
                    <label>CVV</label>
                    <input type="password" placeholder="code" value={cvv} onChange={(e) => setCvc(e.target.value)}/>
                  </div>
                  <button onClick={payment}>Pay Now</button>
                  
                </div>
             </div>
             
             </div>
    )}

export default Payment;

    

