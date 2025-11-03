export default function Template1({ data }) {
    const {
      companyName,
      clientName,
      billingAddress,
      date,
      invoiceNumber,
      items,
      subtotal,
      taxAmount,
      total,
      amountPaid,
      balance,
      terms,
      notes,
      currency,
    } = data;
  
    return (
      <div className="bg-white text-gray-800 p-8 rounded-lg border border-gray-200 font-sans">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">{companyName}</h1>
  
        <div className="flex justify-between mb-6">
          <div>
            <p className="text-sm">Bill To:</p>
            <p className="font-semibold">{clientName}</p>
            <p className="text-sm text-gray-600">{billingAddress}</p>
          </div>
          <div className="text-right">
            <p>Invoice #: <strong>{invoiceNumber}</strong></p>
            <p>Date: <strong>{date}</strong></p>
          </div>
        </div>
  
        <table className="w-full border border-gray-300 mb-6 text-sm">
          <thead className="bg-blue-700 text-white">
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
                <td className="p-2 text-right">
                  {item.rate} {currency}
                </td>
                <td className="p-2 text-right">
                  {(item.quantity * item.rate).toFixed(2)} {currency}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
  
        <div className="text-right mb-4 text-sm">
          <p>Subtotal: {subtotal.toFixed(2)} {currency}</p>
          <p>Tax: {taxAmount.toFixed(2)} {currency}</p>
          <p className="font-bold text-lg mt-1">Total: {total.toFixed(2)} {currency}</p>
          <p>Paid: {amountPaid} {currency}</p>
          <p className="text-red-500 font-semibold">Balance: {balance.toFixed(2)} {currency}</p>
        </div>
  
        <div className="border-t pt-3 text-sm">
          <p><strong>Terms:</strong> {terms}</p>
          <p><strong>Notes:</strong> {notes}</p>
        </div>
      </div>
    );
  }
  