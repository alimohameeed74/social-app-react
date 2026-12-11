import { Alert } from "flowbite-react";
import { HiInformationCircle } from "react-icons/hi";
export default function AlertMess({ mess, status }) {
  return (
    <Alert color={status} icon={HiInformationCircle}>
      <span className="font-medium">{mess}.</span>
    </Alert>
  );
}
