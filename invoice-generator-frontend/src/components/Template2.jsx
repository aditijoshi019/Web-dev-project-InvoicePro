export default function Template2({ data }) {
    const { companyName, clientName, billingAddress, date, invoiceNumber, items, subtotal, taxAmount, total, amountPaid, balance, terms, notes, currency } = data;
  
    return (
      <div className="bg-gray-50 p-8 rounded-lg border border-gray-300 font-sans text-gray-800">
        <div className="flex justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold uppercase">{companyName}</h1>
            <p className="text-sm text-gray-600">Invoice #{invoiceNumber}</p>
          </div>
          <div className="text-right">
            <p>Date: <strong>{date}</strong></p>
          </div>
        </div>
  
        <div className="mb-6">
          <p className="font-semibold">Bill To:</p>
          <p>{clientName}</p>
          <p className="text-sm text-gray-600">{billingAddress}</p>
        </div>
  
        <table className="w-full text-sm border-collapse mb-6">
          <thead>
            <tr className="bg-gray-700 text-white">
              <th className="p-2 text-left">Item</th>
              <th className="p-2 text-right">Qty</th>
              <th className="p-2 text-right">Price</th>
              <th className="p-2 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={i} className="border-b border-gray-300">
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
  
        <div className="text-right text-sm mb-6">
          <p>Subtotal: {subtotal.toFixed(2)} {currency}</p>
          <p>Tax: {taxAmount.toFixed(2)} {currency}</p>
          <p className="font-bold text-lg mt-1">Total: {total.toFixed(2)} {currency}</p>
          <p>Paid: {amountPaid} {currency}</p>
          <p className="text-red-500 font-semibold">Balance: {balance.toFixed(2)} {currency}</p>
        </div>
  
        <div className="border-t border-gray-400 pt-3 text-sm">
          <p><strong>Terms:</strong> {terms}</p>
          <p><strong>Notes:</strong> {notes}</p>
        </div>
      </div>
    );
  }
  