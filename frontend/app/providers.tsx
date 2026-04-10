"use client";

import { SuiClientProvider, WalletProvider } from "@mysten/dapp-kit";
import { CoreClient } from "@mysten/sui/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { type ReactNode, useMemo } from "react";

const queryClient = new QueryClient();

const DEVNET_URL = "https://fullnode.devnet.sui.io:443";

export function Providers({ children }: { children: ReactNode }) {
  const client = useMemo(
    () => new CoreClient({ url: DEVNET_URL }),
    []
  );

  return (
    <QueryClientProvider client={queryClient}>
      <SuiClientProvider client={client}>
        <WalletProvider>{children}</WalletProvider>
      </SuiClientProvider>
    </QueryClientProvider>
  );
}
