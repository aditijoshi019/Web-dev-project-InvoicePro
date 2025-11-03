export default function Template4({ data }) {
    const { companyName, clientName, billingAddress, date, invoiceNumber, items, subtotal, taxAmount, total, amountPaid, balance, terms, notes, currency } = data;
  
    return (
      <div className="bg-white p-8 rounded-lg border border-green-600 text-gray-800">
        <div className="flex justify-between mb-6">
          <h1 className="text-3xl font-bold text-green-700">{companyName}</h1>
          <div className="text-right">
            <p>Invoice #: {invoiceNumber}</p>
            <p>Date: {date}</p>
          </div>
        </div>
  
        <div className="mb-6">
          <p className="font-semibold">Bill To:</p>
          <p>{clientName}</p>
          <p className="text-sm">{billingAddress}</p>
        </div>
  
        <table className="w-full text-sm border border-green-700 mb-6">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="p-2 text-left">Item</th>
              <th className="p-2 text-right">Qty</th>
              <th className="p-2 text-right">Rate</th>
              <th className="p-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={i} className="border-b border-green-300">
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
  
        <div className="text-right text-sm">
          <p>Subtotal: {subtotal.toFixed(2)} {currency}</p>
          <p>Tax: {taxAmount.toFixed(2)} {currency}</p>
          <p className="font-bold text-lg text-green-700 mt-1">Total: {total.toFixed(2)} {currency}</p>
          <p>Paid: {amountPaid} {currency}</p>
          <p className="text-red-500 font-semibold">Balance: {balance.toFixed(2)} {currency}</p>
        </div>
  
        <div className="border-t border-green-700 mt-4 pt-2 text-sm">
          <p><strong>Terms:</strong> {terms}</p>
          <p><strong>Notes:</strong> {notes}</p>
        </div>
      </div>
    );
  }
  