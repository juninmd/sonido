import { type CSSProperties, useEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { Button, type ButtonProps } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./HoldButton.css";

export interface HoldButtonProps extends Omit<ButtonProps, "onClick" | "href" | "asChild" | "appearance" | "loading"> {
  /** Chamado quando o botão fica pressionado pelo tempo todo. */
  onConfirm: () => void;
  /** Quanto tempo segurar, em ms. */
  duration?: number;
}

/**
 * Confirma segurando o botão: soltar antes cancela. Funciona com toque, mouse, Espaço e Enter.
 * Leitor de tela e controle por voz, que só "clicam", confirmam com dois cliques seguidos.
 */
export function HoldButton({
  onConfirm,
  duration = 1200,
  variant = "danger",
  disabled,
  children,
  className,
  style,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  onPointerCancel,
  onBlur,
  onContextMenu,
  onKeyDown,
  onKeyUp,
  ...rest
}: HoldButtonProps) {
  const { messages } = useSonido();
  const [holding, setHolding] = useState(false);
  const [armed, setArmed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // Marca que o clique seguinte veio de um pressionar de verdade e já foi tratado.
  const pressed = useRef(false);

  const cancel = () => {
    clearTimeout(timer.current);
    setHolding(false);
  };
  const abandon = () => {
    cancel();
    pressed.current = false;
  };
  const start = () => {
    if (disabled) return;
    pressed.current = true;
    setArmed(false);
    setHolding(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setHolding(false);
      onConfirm();
    }, duration);
  };

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (disabled) {
      clearTimeout(timer.current);
      setHolding(false);
      setArmed(false);
    }
  }, [disabled]);

  return (
    <>
      <Button
        data-slot="hold-button"
        variant={variant}
        disabled={disabled}
        className={cx("sn-hold", holding && "sn-hold--on", className)}
        style={{ "--sn-hold-duration": `${duration}ms`, ...style } as CSSProperties}
        title={messages.holdHint}
        onPointerDown={(e) => {
          onPointerDown?.(e);
          if (e.button === 0) start();
        }}
        onPointerUp={(e) => {
          onPointerUp?.(e);
          cancel();
        }}
        // Saindo do botão não há clique depois: o próximo clique já não é deste gesto.
        // No toque o pointerleave vem entre soltar e o click: só desiste se ainda estiver apertado.
        onPointerLeave={(e) => {
          onPointerLeave?.(e);
          if (e.buttons !== 0) abandon();
          else cancel();
        }}
        onPointerCancel={(e) => {
          onPointerCancel?.(e);
          abandon();
        }}
        onBlur={(e) => {
          onBlur?.(e);
          cancel();
          setArmed(false);
        }}
        onContextMenu={(e) => {
          onContextMenu?.(e);
          e.preventDefault();
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.key !== " " && e.key !== "Enter") return;
          e.preventDefault();
          if (!e.repeat) start();
        }}
        onKeyUp={(e) => {
          onKeyUp?.(e);
          if (e.key !== " " && e.key !== "Enter") return;
          e.preventDefault();
          cancel();
          pressed.current = false;
        }}
        onClick={() => {
          if (pressed.current) {
            pressed.current = false;
            return;
          }
          if (armed) {
            setArmed(false);
            onConfirm();
          } else setArmed(true);
        }}
        {...rest}
      >
        <span className="sn-hold__fill" aria-hidden="true" />
        <span className="sn-hold__text">{armed ? messages.holdAgain : children}</span>
      </Button>
      <span className="sn-visually-hidden" role="status">
        {armed ? messages.holdAgain : ""}
      </span>
    </>
  );
}
