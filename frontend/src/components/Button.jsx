import { motion } from "framer-motion";

const variants = {
  primary: "btn-apple-primary",
  secondary: "btn-apple-secondary",
  ghost: "btn-apple-ghost",
};

export default function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  href,
  ...props
}) {
  const classes = [variants[variant], size === "sm" ? "btn-apple-sm" : "", className]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <motion.a
        href={href}
        whileTap={{ scale: 0.96 }}
        className={classes}
        target={props.target}
        rel={props.rel}
        download={props.download}
      >
        {children}
      </motion.a>
    );
  }

  const { type = "button", ...buttonProps } = props;

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      className={classes}
      type={type}
      {...buttonProps}
    >
      {children}
    </motion.button>
  );
}
