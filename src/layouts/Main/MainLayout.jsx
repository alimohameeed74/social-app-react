import { Outlet } from "react-router";
import AuthProvider from "../../shared/contexts/AuthContext/AuthContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();
export default function MainLayout() {
  return (
    <>
      <AuthProvider>
        <QueryClientProvider client={queryClient}>
          <Outlet />
        </QueryClientProvider>
      </AuthProvider>
    </>
  );
}
