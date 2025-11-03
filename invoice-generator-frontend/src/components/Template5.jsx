export default function Template5({ data }) {
    const { companyName, clientName, billingAddress, date, invoiceNumber, items, subtotal, taxAmount, total, amountPaid, balance, terms, notes, currency } = data;
  
    return (
      <div className="bg-gray-900 text-gray-100 p-10 rounded-xl font-sans">
        <h1 className="text-3xl font-bold text-white mb-6">{companyName}</h1>
  
        <div className="flex justify-between mb-8">
          <div>
            <p className="text-sm">Bill To:</p>
            <p className="font-semibold text-white">{clientName}</p>
            <p className="text-sm text-gray-400">{billingAddress}</p>
          </div>
          <div className="text-right text-gray-300">
            <p>Invoice #: {invoiceNumber}</p>
            <p>Date: {date}</p>
          </div>
        </div>
  
        <table className="w-full border-collapse text-sm mb-6">
          <thead>
            <tr className="bg-gray-800 text-gray-100">
              <th className="p-2 text-left">Item</th>
              <th className="p-2 text-right">Qty</th>
              <th className="p-2 text-right">Rate</th>
              <th className="p-2 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={i} className="border-b border-gray-700">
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
  
        <div className="text-right text-sm text-gray-200">
          <p>Subtotal: {subtotal.toFixed(2)} {currency}</p>
          <p>Tax: {taxAmount.toFixed(2)} {currency}</p>
          <p className="font-bold text-lg text-white mt-1">Total: {total.toFixed(2)} {currency}</p>
          <p>Paid: {amountPaid} {currency}</p>
          <p className="text-red-400 font-semibold">Balance: {balance.toFixed(2)} {currency}</p>
        </div>
  
        <div className="border-t border-gray-700 mt-4 pt-3 text-sm text-gray-300">
          <p><strong>Terms:</strong> {terms}</p>
          <p><strong>Notes:</strong> {notes}</p>
        </div>
      </div>
    );
  }
  