import { useForm } from "react-hook-form";
import { imageUpload } from "../../utils";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useAuth from "../../hooks/useAuth";
import LoadingSpinner from "../Shared/LoadingSpinner";
import ErrorPage from "../../pages/ErrorPage";
import { TbFidgetSpinner } from "react-icons/tb";
import { toast } from "react-hot-toast";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const AddPlantForm = () => {
  const { user } = useAuth();
   const axiosSecure = useAxiosSecure()
  const queryClient = useQueryClient(); 

  //  Mutation (POST)
  const {
    isPending,
    isError,
    mutateAsync,
    reset: mutationReset,
  } = useMutation({
    mutationFn: async (payload) =>
      await axiosSecure.post(`/plants`, payload),

    onSuccess: (data) => {
      toast.success("Plant added successfully!");
      queryClient.invalidateQueries(["plants"]);

      mutationReset();
    },

    onError: () => {
      toast.error("Failed to add plant!");
    },

    retry: 3,
  });

  // React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  // Submit Handler
  const onSubmit = async (data) => {
    try {
      const { name, description, quantity, price, category, image } = data;

      const imageFile = image[0];
      const imageURL = await imageUpload(imageFile);

      const plantData = {
        image: imageURL,
        name,
        description,
        quantity: Number(quantity),
        price: Number(price),
        category,
        seller: {
          image: user?.photoURL,
          name: user?.displayName,
          email: user?.email,
        },
      };

      await mutateAsync(plantData);
      reset();
    } catch (err) {
      toast.error("Something went wrong!");
    }
  };

  if (isPending) return <LoadingSpinner />;
  if (isError) return <ErrorPage />;

  return (
    <div className="w-full min-h-[calc(100vh-40px)] flex flex-col justify-center items-center text-gray-800 rounded-xl bg-gray-50">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* LEFT */}
          <div className="space-y-6">

            {/* Name */}
            <div className="space-y-1 text-sm">
              <label className="block text-gray-600">Name</label>
              <input
                type="text"
                placeholder="Plant Name"
                className="w-full px-4 py-3 text-gray-800 border border-lime-300 focus:outline-lime-500 rounded-md bg-white"
                {...register("name", { required: "Name is required" })}
              />
              {errors.name && (
                <p className="text-red-500 text-xs">{errors.name.message}</p>
              )}
            </div>

            {/* Category */}
            <div className="space-y-1 text-sm">
              <label className="block text-gray-600">Category</label>
              <select
                className="w-full px-4 py-3 border-lime-300 focus:outline-lime-500 rounded-md bg-white"
                {...register("category", { required: "Category is required" })}
              >
                <option value="Indoor">Indoor</option>
                <option value="Outdoor">Outdoor</option>
                <option value="Succulent">Succulent</option>
                <option value="Flowering">Flowering</option>
              </select>
              {errors.category && (
                <p className="text-red-500 text-xs">{errors.category.message}</p>
              )}
            </div>

            {/* Description */}
            <div className="space-y-1 text-sm">
              <label className="block text-gray-600">Description</label>
              <textarea
                placeholder="Write plant description here..."
                className="block rounded-md w-full h-32 px-4 py-3 text-gray-800 border border-lime-300 bg-white focus:outline-lime-500"
                {...register("description", {
                  required: "Description is required",
                })}
              ></textarea>
              {errors.description && (
                <p className="text-red-500 text-xs">{errors.description.message}</p>
              )}
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-6 flex flex-col">

            {/* Price & Quantity */}
            <div className="flex justify-between gap-2">

              {/* Price */}
              <div className="space-y-1 text-sm">
                <label className="block text-gray-600">Price</label>
                <input
                  type="number"
                  placeholder="Price"
                  className="w-full px-4 py-3 text-gray-800 border border-lime-300 rounded-md bg-white"
                  {...register("price", { required: "Price is required" })}
                />
                {errors.price && (
                  <p className="text-red-500 text-xs">{errors.price.message}</p>
                )}
              </div>

              {/* Quantity */}
              <div className="space-y-1 text-sm">
                <label className="block text-gray-600">Quantity</label>
                <input
                  type="number"
                  placeholder="Quantity"
                  className="w-full px-4 py-3 text-gray-800 border border-lime-300 rounded-md bg-white"
                  {...register("quantity", { required: "Quantity is required" })}
                />
                {errors.quantity && (
                  <p className="text-red-500 text-xs">{errors.quantity.message}</p>
                )}
              </div>
            </div>

            {/* Image */}
            <div className="p-4 w-full m-auto rounded-lg">
              <div className="file_upload px-5 py-3 border-4 border-dotted border-gray-300 rounded-lg text-center">
                <label>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    {...register("image", { required: "Image is required" })}
                  />
                  <div className="bg-lime-500 text-white rounded font-semibold cursor-pointer p-1 px-3 hover:bg-lime-600">
                    Upload
                  </div>
                </label>

                {errors.image && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.image.message}
                  </p>
                )}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full p-3 mt-5 text-white rounded shadow-md bg-lime-500 hover:bg-lime-600"
            >
              {isPending ? (
                <TbFidgetSpinner className="animate-spin m-auto" />
              ) : (
                "Save & Continue"
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddPlantForm;
