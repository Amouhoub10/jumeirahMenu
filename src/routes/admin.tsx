import { createFileRoute, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isLogin = pathname === "/admin/login";

  useEffect(() => {
    if (!loading && !user && !isLogin) {
      navigate({ to: "/admin/login", replace: true });
    }
    if (!loading && user && isLogin) {
      navigate({ to: "/admin", replace: true });
    }
  }, [user, loading, isLogin, navigate]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper">
        <p className="text-sm text-navy/60 tracking-wider uppercase">Chargement…</p>
      </div>
    );
  }

  if (!user && !isLogin) return null;

  return (
    <div className={isLogin ? "" : "min-h-screen bg-paper/95"}>
      <Outlet />
    </div>
  );
}
