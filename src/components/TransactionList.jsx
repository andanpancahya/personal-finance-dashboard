function TransactionList({ transactions, onDelete }) {
  if (transactions.length === 0) {
    return (
      <p className="text-gray-500 text-center">
        Belum ada transaksi
      </p>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h2 className="text-lg font-semibold mb-4">
        Daftar Transaksi
      </h2>

      <ul className="space-y-3">
        {transactions.map((item) => (
          <li
            key={item.id}
            className="flex justify-between items-center border-b pb-2"
          >
            <div>
              <p className="font-medium capitalize">
                {item.type}
              </p>
              <p className="text-sm text-gray-500">
                Rp {item.amount}
              </p>
            </div>

            <button
              onClick={() => onDelete(item.id)}
              className="text-red-500 hover:text-red-700 text-sm"
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TransactionList;