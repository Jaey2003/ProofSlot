"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, UserCheck, GraduationCap } from "lucide-react";
import { authApi } from "@/lib/api";

export default function RoleSelectionPage() {
  const router = useRouter();
  const [role, setRole] = useState<"student" | "verifier">("student");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await authApi.updateRole(role);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to set role");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
        <div className="flex items-center gap-2 mb-6">
          <Shield className="w-8 h-8 text-indigo-500" />
          <h1 className="text-2xl font-bold">Select Your Role</h1>
        </div>

        <p className="text-slate-400 mb-6">
          Welcome to ProofSlot! Please select your role to continue.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-500/10 text-red-400 text-sm p-3 rounded-lg">
              {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setRole("student")}
              className={`p-4 rounded-xl border-2 transition text-left ${
                role === "student"
                  ? "border-indigo-500 bg-indigo-500/10"
                  : "border-slate-700 hover:border-slate-600"
              }`}
            >
              <GraduationCap className="w-8 h-8 text-indigo-500 mb-2" />
              <div className="font-semibold">Student</div>
              <div className="text-xs text-slate-400 mt-1">Contributor</div>
            </button>

            <button
              type="button"
              onClick={() => setRole("verifier")}
              className={`p-4 rounded-xl border-2 transition text-left ${
                role === "verifier"
                  ? "border-indigo-500 bg-indigo-500/10"
                  : "border-slate-700 hover:border-slate-600"
              }`}
            >
              <UserCheck className="w-8 h-8 text-indigo-500 mb-2" />
              <div className="font-semibold">Verifier</div>
              <div className="text-xs text-slate-400 mt-1">Mentor/Organizer</div>
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-medium py-2.5 rounded-lg transition mt-6"
          >
            {loading ? "Processing..." : "Continue to Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}
