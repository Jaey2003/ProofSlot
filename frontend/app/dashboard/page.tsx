"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCurrentAccount, useConnectWallet, useWallets } from "@mysten/dapp-kit";
import { authApi, userApi } from "@/lib/api";
import { Wallet, LogOut, ShieldCheck } from "lucide-react";

export default function Dashboard() {
  const router = useRouter();
  const account = useCurrentAccount();
  const wallets = useWallets();
  const { mutate: connect } = useConnectWallet();
  const [role, setRole] = useState<string>("student");
  const [email, setEmail] = useState<string>("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await userApi.getProfile();
        if (data.user) {
          setEmail(data.user.email || "");
          setRole(data.user.role || "student");
        }
      } catch (error) {
        console.error("Failed to fetch user:", error);
      }
    };
    fetchUser();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <nav className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-indigo-500" />
          <span className="font-bold text-lg">ProofSlot</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-400 hidden sm:block">{email} • {role}</span>
          <button onClick={async () => {
            try {
              await authApi.signOut();
              router.push("/auth");
            } catch (error) {
              console.error("Sign out failed:", error);
            }
          }} className="p-2 hover:bg-slate-800 rounded-lg">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto">
        {!account ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center">
            <Wallet className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">Connect Your Sui Wallet</h2>
            <p className="text-slate-400 mb-6">
              Required to {role === "verifier" ? "verify contributions" : "log contributions & receive proofs"}.
            </p>
            <button
              onClick={() => wallets[0] && connect({ wallet: wallets[0] })}
              className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg font-medium"
            >
              Connect Wallet
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-6 flex items-center gap-4">
              <ShieldCheck className="w-8 h-8 text-emerald-500" />
              <div>
                <h3 className="font-bold text-emerald-400">Ready to Build Proof</h3>
                <p className="text-sm text-slate-400">Wallet connected: {account.address.slice(0, 6)}...{account.address.slice(-4)}</p>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="font-bold mb-4">Quick Actions</h3>
              <button className="w-full bg-slate-800 hover:bg-slate-700 py-3 rounded-lg text-left px-4">
                Create New Proof Request
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
