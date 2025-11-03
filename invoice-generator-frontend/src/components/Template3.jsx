export default function Template3({ data }) {
    const { companyName, clientName, billingAddress, date, invoiceNumber, items, subtotal, taxAmount, total, amountPaid, balance, terms, notes, currency } = data;
  
    return (
      <div className="bg-white p-10 border-4 border-yellow-500 rounded-xl shadow-md text-gray-800 font-serif">
        <h1 className="text-4xl font-bold text-yellow-600 mb-6">{companyName}</h1>
  
        <div className="flex justify-between mb-6">
          <div>
            <p className="font-semibold">Bill To:</p>
            <p>{clientName}</p>
            <p className="text-sm">{billingAddress}</p>
          </div>
          <div className="text-right">
            <p><strong>Invoice #: </strong>{invoiceNumber}</p>
            <p><strong>Date: </strong>{date}</p>
          </div>
        </div>
  
        <table className="w-full border border-yellow-600 text-sm mb-6">
          <thead className="bg-yellow-500 text-white">
            <tr>
              <th className="p-2 text-left">Description</th>
              <th className="p-2 text-right">Qty</th>
              <th className="p-2 text-right">Rate</th>
              <th className="p-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={i} className="border-b">
                <td className="p-2">{item.description}</td>
                <td className="p-2 text-right">{item.quantity}</td>
                <td className="p-2 text-right">{item.rate}</td>
                <td className="p-2 text-right">
                  {(item.quantity * item.rate).toFixed(2)} {currency}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
  
        <div className="text-right">
          <p>Subtotal: {subtotal.toFixed(2)} {currency}</p>
          <p>Tax: {taxAmount.toFixed(2)} {currency}</p>
          <p className="font-bold text-lg text-yellow-700 mt-1">Total: {total.toFixed(2)} {currency}</p>
          <p>Paid: {amountPaid} {currency}</p>
          <p className="text-red-500 font-semibold">Balance: {balance.toFixed(2)} {currency}</p>
        </div>
  
        <div className="border-t border-yellow-500 mt-4 pt-2 text-sm">
          <p><strong>Terms:</strong> {terms}</p>
          <p><strong>Notes:</strong> {notes}</p>
        </div>
      </div>
    );
  }
  