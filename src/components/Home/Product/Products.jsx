import { useState, useEffect } from "react";
import ErrorAlert from "./ErrorAlert"; 
import apiClient from "../../../services/api-client";

const Products = () => {
  const [product, setProduct] = useState([]);
  const [isloading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const fetchProduct = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await apiClient.get(`/pets/?page=${1}`);
        if (cancelled) return;
        const list = Array.isArray(data?.results)
          ? data.results
          : Array.isArray(data)
          ? data
          : [];
        setProduct(list);
      } catch (err) {
        if (cancelled) return;
        setError(err?.message || "Failed to load products");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchProduct();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="container mx-auto px-4 py-4 ">
      <div className="flex  md:flex-row justify-between items-center my-10">
        <h1 className="text-2xl font-monospace md:font-bold md:text-3xl font-bold text-gray-800 mb-4 md:mb-0">
          <span className="pb-1 capitalize ">Trending </span>
        </h1>
        <button className="px-4 py-2 md:px-6 md:py-3 text-lg rounded-4xl bg-gradient-to-l hover:bg-gradient-to-r from-blue-500 to-purple-500 hover:bg-blue-700 text-gray-200 ">
          All Collections
        </button>
      </div>

      {isloading ? (
        <div className="flex items-center justify-center h-[20vh]">
          <div className="flex flex-col items-center">
            <span className="loading loading-spinner loading-xl text-4xl text-indigo-600"></span>
            <p className="mt-4 text-gray-600">Loading products...</p>
          </div>
        </div>
      ) : error ? (
        <ErrorAlert errors={error.toString() || "Somthing ERROR Found"} />
      ) : !error &&
        !isloading &&
        Array.isArray(product) &&
        product.length >= 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
          {product.slice(0, 5).map((product) => {
            const image = product?.pet_images?.[0]?.image || product?.image;
            const title = product?.name || product?.title || "Untitled";
            const category =
              product?.category_name || product?.category || "Pet";
            const description = product?.description;
            const price = Number(product?.price ?? 0);
            return (
              <div
                className="relative border-2 border-gray-600/50 rounded-xl overflow-hidden shadow-md hover:shadow-lg flex flex-col h-full
              transform hover:scale-104 transition-all duration-500"
                key={product.id}
              >
                <div
                  className="bg-gray-200/80 rounded-xl overflow-hidden relative flex flex-col h-full z-10 
                hover:bg-gradient-to-t hover:from-blue-100/20 hover:to-blue-200/50"
                >
                  <div className="relative h-50 bg-gray-100 overflow-hidden rounded-b-xl">
                    <img
                      className="h-full bg-gray-50 w-full object-contain p-4 object-center transition-transform duration-500 ease-in-out hover:scale-105"
                      src={image}
                      alt={title}
                      loading="lazy"
                    />
                    <div className="absolute top-2 right-2">
                      <span className="bg-blue-600/80 text-white text-xs px-2 py-1 rounded-full">
                        {category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-grow flex flex-col">
                    <h2 className="text-xl font-semibold  text-gray-800 mb-1 line-clamp-2">
                      {title}
                    </h2>
                    <h2 className="text-base text-gray-800 mb-1.5 line-clamp-2">
                      {description}
                    </h2>
                    <div className="flex items-center gap-1 mb-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(4.5)
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }`}
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">(5)</span>
                    </div>

                    <div className="flex justify-between items-center mt-auto pt-4 border-t-1 border-gray-800">
                      <span className="text-xl font-bold text-gray-600">
                        ${price.toFixed(2)}
                      </span>
                      <button className="rounded-4xl bg-green-500 border-gray-900 bg-gradient-to-l hover:bg-gradient-to-r from-blue-500 to-purple-500 hover:bg-blue-700 text-gray-200 px-5 py-2  transition-colors duration-300 flex items-center font-medium text-sm">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div>
          <h1>Nothing Product Found</h1>
        </div>
      )}
    </section>
  );
};

export default Products;
