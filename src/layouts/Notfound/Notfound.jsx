import { Button } from "flowbite-react";
import { useNavigate } from "react-router";

export default function Notfound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
      <h1 className="text-8xl font-bold text-gray-800">404</h1>

      <h2 className="text-2xl font-semibold">Page Not Found</h2>

      <p className="text-gray-500">
        Sorry, the page you're looking for doesn't exist.
      </p>

      <Button
        onClick={() => navigate(-1)}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Go Back
      </Button>
    </div>
  );
}
