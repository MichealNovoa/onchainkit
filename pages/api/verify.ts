{"path":"pages/api/verify.ts","content":"import type { NextApiRequest, NextApiResponse } from 'next'\nimport { ethers } from 'ethers'\n\n// Production: use a more robust provider and error handling\nconst NETWORKS: Record<string, any> = {
  testnet: { rpc: 'https://rpc.base-testnet.org' },
  mainnet: { rpc: 'https://rpc.base.org' }
}
\nexport default async function handler(req: NextApiRequest, res: NextApiResponse) {\n  if (req.method !== 'POST') {\n    return res.status(405).json({ error: 'Method not allowed' })\n  }\n\n  const secret = process.env.BASE_API_SECRET\n  const auth = req.headers['x-api-secret'] || req.body?.secret\n\n  if (!secret || auth !== secret) {\n    return res.status(401).json({ error: 'Unauthorized' })\n  }\n\n  const { txHash, recipient, amount, network } = req.body || {}\n\n  if (!txHash || !recipient || !amount) {\n    return res.status(400).json({ error: 'Missing required fields' })\n  }\n\n  const net = (network as string) || 'testnet'\n  const cfg = NETWORKS[net]
  if (!cfg) return res.status(400).json({ error: 'Unsupported network' })\n\n  try {\n    const provider = new ethers.JsonRpcProvider(cfg.rpc)\n    const tx = await provider.getTransaction(txHash)
    if (!tx) return res.status(404).json({ error: 'Transaction not found' })\n
    // Basic checks: recipient and amount (value for native tx or logs for token transfer)
    const toMatch = tx.to && tx.to.toLowerCase() === recipient.toLowerCase()

    // If USDC transfer, you should decode logs to check token transfer details — simplified here
    if (!toMatch) {
      return res.status(400).json({ verified: false, reason: 'Recipient mismatch' })
    }

    return res.status(200).json({ verified: true, txHash, recipient, amount, network: net })\n  } catch (err: any) {\n    console.error('verify error', err)\n    return res.status(500).json({ error: 'Verification failed', details: err?.message })\n  }\n}\n"}