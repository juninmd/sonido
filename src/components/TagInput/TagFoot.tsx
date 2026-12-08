import type { ReactNode } from "react";

interface TagFootProps {
  msgId: string;
  countId: string;
  message?: ReactNode;
  count: number;
  max?: number;
}

export function TagFoot({ msgId, countId, message, count, max }: TagFootProps) {
  if (!message && max === undefined) return null;
  return (
    <div className="sn-taginput__foot">
      {message && (
        <p id={msgId} className="sn-field__msg">
          {message}
        </p>
      )}
      {max !== undefined && (
        <span id={countId} className="sn-taginput__count">
          {count}/{max}
        </span>
      )}
    </div>
  );
}
