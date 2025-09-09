export default function HomePage() {
  return (
    <div className="p-8">
     
      <div className="grid grid-cols-3 gap-6">
        
      
        <div className="bg-white shadow-lg rounded-2xl p-4">
          <h2 className="text-center text-xl font-bold mb-4">PRODUCTS</h2>
          <div className="h-70 bg-red-600 rounded-lg"></div>
          <p className="mt-4 text-sm text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit...
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-4">
          <h2 className="text-center text-xl font-bold mb-4">STOCK</h2>
          <div className="h-70 bg-red-600 rounded-lg"></div>
          <p className="mt-4 text-sm text-gray-600">
          </p>
        </div>

        <div className="bg-violet shadow-lg rounded-2xl p-4">
          <h2 className="text-center text-xl font-bold mb-4">BILLING</h2>
          <div className="h-70 bg-red-600 rounded-lg"></div>
          <p className="mt-4 text-sm text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit...
          </p>
        </div>

      </div>
    </div>
  );
}
