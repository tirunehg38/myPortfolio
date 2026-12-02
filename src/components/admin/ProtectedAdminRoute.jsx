import { Navigate, useLocation } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useAdminSession } from "../../hooks/useAdminAuth";

export default function ProtectedAdminRoute({ children }) {
  const location = useLocation();
  const { data: user, isLoading, isError } = useAdminSession();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#17161e] text-[#f5f5f8]">
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-[#201f29] px-8 py-6 shadow-xl">
          <Loader2 className="h-6 w-6 animate-spin text-[#f8d49a]" />
          <p className="text-sm font-medium text-[#b4b3c0]">
            Validating admin session...
          </p>
        </div>
      </div>
    );
  }

  if (isError || !user) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return children;
}
