import { useState } from 'react';
import { Send } from 'lucide-react';

export default function QuickTransfer() {
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [status, setStatus] = useState('idle');

  function handleTransfer(e) {
    e.preventDefault();
    if (!amount || !recipient) return;
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setAmount('');
      setRecipient('');
      setTimeout(() => setStatus('idle'), 3000);
    }, 800);
  }

  return (
    <div className="bg-card border border-color rounded-md p-5 mb-6 transition-all hover:shadow-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[0.9rem] font-semibold text-primary">Quick Transfer</h3>
      </div>
      <form onSubmit={handleTransfer}>
        <div className="flex flex-col gap-3 mb-4">
          <select
            className="w-full text-[0.8rem] py-2 px-3 rounded-sm border border-color bg-input text-primary transition-colors focus:outline-none focus:border-accent appearance-none bg-no-repeat bg-[position:right_10px_center] pr-[30px]"
            style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%236b7280\' stroke-width=\'2\'%3E%3Cpath d=\'m6 9 6 6 6-6\'/%3E%3C/svg%3E")' }}
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            required
          >
            <option value="" disabled>Select Recipient</option>
            <option value="john">John Doe</option>
            <option value="sarah">Sarah Smith</option>
            <option value="mike">Mike Johnson</option>
            <option value="external">New External Account...</option>
          </select>

          <div className="relative">
            <span className="absolute left-[12px] top-1/2 -translate-y-1/2 text-tertiary text-[0.8rem]">$</span>
            <input
              type="number"
              className="w-full text-[0.8rem] pl-6 py-2 pr-3 rounded-sm border border-color bg-input text-primary transition-colors focus:outline-none focus:border-accent"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              step="0.01"
              min="1"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full flex justify-center items-center gap-1.5 py-[7px] px-3.5 rounded-sm bg-accent text-white text-[0.8rem] font-medium transition hover:bg-accent-hover disabled:opacity-60 disabled:cursor-wait"
          disabled={status !== 'idle'}
        >
          {status === 'idle' && <><Send size={14} /> Send Money</>}
          {status === 'loading' && 'Processing...'}
          {status === 'success' && 'Transfer Sent!'}
        </button>
      </form>
    </div>
  );
}
