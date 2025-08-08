import { CDN_URL } from "../../utils/constansts";

function RestCard({ data }) {
  return (
    <div className="border border-gray-200 p-2 rounded-lg shadow hover:shadow-md transition w-full sm:w-full md:w-64">
      <img
        src={CDN_URL + data.info.cloudinaryImageId}
        alt={data.info.name}
        className="h-48 w-full object-cover rounded"
      />
      <h2 className="mt-2 text-lg font-semibold">{data.info.name}</h2>
      <p className="text-sm text-gray-500">
        {data.info.cuisines.join(", ")}
      </p>
      <p className="text-sm text-gray-600">
        ⭐ {data.info.avgRating} • {data.info.costForTwo}
      </p>
    </div>
  );
}

export default RestCard;
