import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";
import { FaArrowRight } from "react-icons/fa";
import { PiTildeBold } from "react-icons/pi";
import emailjs from "@emailjs/browser";
import { terminal } from "../constant/index";
import { CONTACT_EMAIL } from "../data/navigation";

const EMAILJS_SERVICE_ID = (
  import.meta.env.VITE_EMAILJS_SERVICE_ID || "vikram_2802"
).trim();
const EMAILJS_TEMPLATE_ID = (
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_u95xbzj"
).trim();
const EMAILJS_PUBLIC_KEY = (
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "RstmA0gMKEZvyIjTO"
).trim();

const TERMINAL_STEPS = [
  { key: "name", label: "Enter Name:", type: "text" },
  { key: "email", label: "Enter Email :", type: "email" },
  { key: "description", label: "Enter Description:", type: "text" },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Footer = ({ isFullSize, setIsFullSize }) => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [validationError, setValidationError] = useState("");
  const [submitStatus, setSubmitStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");
  const [isRemove, setIsRemove] = useState(false);
  const [isExit, setIsExit] = useState(false);
  const [clickedInside, setClickedInside] = useState(false);

  const inputRef = useRef(null);
  const boxRef = useRef(null);
  const terminalBodyRef = useRef(null);

  const currentStepIndex = history.length;
  const showSummary = currentStepIndex >= TERMINAL_STEPS.length;

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history.length, validationError, submitStatus, isFullSize]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (boxRef.current && !boxRef.current.contains(event.target)) {
        setClickedInside(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const resetTerminal = () => {
    setHistory([]);
    setInput("");
    setValidationError("");
    setSubmitStatus("idle");
    setSubmitError("");
  };

  const handleStepSubmit = (e) => {
    e.preventDefault();

    const trimmed = input.trim();
    if (!trimmed) {
      setValidationError("Please enter a value before pressing Enter.");
      return;
    }

    if (currentStepIndex === 1 && !EMAIL_PATTERN.test(trimmed)) {
      setValidationError("Please enter a valid email address.");
      return;
    }

    setValidationError("");
    setHistory((prev) => [...prev, trimmed]);
    setInput("");
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitStatus === "sending") return;

    setSubmitStatus("sending");
    setSubmitError("");
    const templateParams = {
      name: history[0],
      email: history[1],
      description: history[2],
      from_name: history[0],
      from_email: history[1],
      reply_to: history[1],
      message: history[2],
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setSubmitStatus("sent");
    } catch (error) {
      console.error("EmailJS send failed:", error);
      const errorMessage =
        error?.text ||
        error?.message ||
        "Failed to send message. Please check your EmailJS configuration.";
      setSubmitError(errorMessage);
      setSubmitStatus("error");
    }
  };

  const handleReset = (e) => {
    e.preventDefault();
    resetTerminal();
  };

  const handleResize = () => {
    setIsFullSize(!isFullSize);
  };

  const handleRemove = () => {
    setIsRemove((prev) => !prev);
  };

  const handleExit = () => {
    setIsExit((prev) => !prev);
    resetTerminal();
  };

  if (isRemove || isExit) {
    return (
      <button
        type="button"
        onClick={isRemove ? handleRemove : handleExit}
        aria-label="Open contact terminal"
        className="flex flex-col items-center gap-2 rounded-xl p-3 text-white font-prosima cursor-pointer transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green"
      >
        <img
          src={terminal}
          width={50}
          height={50}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <span>Terminal</span>
      </button>
    );
  }

  const activeStep = TERMINAL_STEPS[currentStepIndex];

  return (
    <motion.footer
      ref={boxRef}
      onClick={() => setClickedInside(true)}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={
        isFullSize
          ? "w-full h-full flex flex-col"
          : "w-full max-w-2xl mx-auto h-[65dvh] sm:h-[60dvh] min-h-[380px] max-h-[700px] flex flex-col rounded-lg shadow-2xl overflow-hidden"
      }
    >
      <div
        className={
          isFullSize
            ? "shrink-0 h-12 sm:h-14 bg-black bg-opacity-90 text-white backdrop-blur-lg px-4 py-2 flex justify-between items-center gap-3"
            : "shrink-0 h-11 sm:h-12 bg-black bg-opacity-90 text-white backdrop-blur-lg rounded-t-lg px-4 py-2 flex justify-between items-center gap-3"
        }
      >
        <div className="flex flex-row gap-1">
          <button
            type="button"
            onClick={handleExit}
            aria-label="Close terminal"
            className={
              clickedInside
                ? "bg-red-500 h-3 w-3 rounded-full"
                : "bg-gray-600 h-3 w-3 rounded-full"
            }
          />
          <button
            type="button"
            onClick={handleRemove}
            aria-label="Minimize terminal"
            className={
              clickedInside
                ? "bg-yellow-500 h-3 w-3 rounded-full"
                : "bg-gray-600 h-3 w-3 rounded-full"
            }
          />
          <button
            type="button"
            onClick={handleResize}
            aria-label={isFullSize ? "Restore terminal size" : "Maximize terminal"}
            className={
              clickedInside
                ? "bg-green h-3 w-3 rounded-full"
                : "bg-gray-600 h-3 w-3 rounded-full"
            }
          />
        </div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="min-w-0"
        >
          <p className="text-xs sm:text-sm md:text-base truncate">
            {CONTACT_EMAIL}
          </p>
        </motion.div>
      </div>

      <div
        ref={terminalBodyRef}
        data-lenis-prevent
        className={
          isFullSize
            ? "flex-1 min-h-0 overflow-y-auto overflow-x-auto scrollbar-hide bg-black bg-opacity-60 backdrop-blur-lg text-xs sm:text-sm md:text-base text-gray-300 p-4 sm:p-6 font-mono cursor-text"
            : "flex-1 min-h-0 overflow-y-auto overflow-x-auto scrollbar-hide bg-black bg-opacity-60 backdrop-blur-lg text-xs sm:text-sm md:text-base text-gray-300 p-4 sm:p-6 rounded-b-lg font-mono cursor-text"
        }
        onClick={focusInput}
      >
        <p>Hey there! Ready to build something great together?</p>
        <p className="text-xs text-neutral-400 mt-1">
          Type your reply and press Enter to continue.
        </p>
        <p className="mt-4">
          To get started, what&apos;s your{" "}
          <span className="text-violet-400">name?</span>
        </p>

        <div className="mt-2 space-y-2.5">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="items-center text-green"
          >
            {history.length > 0 && (
              <div>
                <p className="flex items-center gap-2">
                  <FiCheckCircle aria-hidden="true" /> {history[0]}
                </p>
                <p className="text-white">
                  Awesome! And what&apos;s{" "}
                  <span className="text-violet-400">your email?</span>
                </p>
              </div>
            )}
            {history.length > 1 && (
              <div>
                <p className="flex items-center gap-2">
                  <FiCheckCircle aria-hidden="true" /> {history[1]}
                </p>
                <p className="text-white">
                  Perfect, and
                  <span className="text-violet-400"> how can we help you?</span>
                </p>
              </div>
            )}
            {history.length > 2 && (
              <div>
                <p className="flex items-center gap-2">
                  <FiCheckCircle aria-hidden="true" /> {history[2]}
                </p>
              </div>
            )}
          </motion.div>

          {!showSummary && activeStep && (
            <form onSubmit={handleStepSubmit} noValidate>
              <div className="flex items-center text-white mt-4 flex-wrap gap-y-1">
                <span className="text-green flex flex-row gap-2 items-center justify-center pr-3 shrink-0">
                  <FaArrowRight size={15} aria-hidden="true" />
                  <PiTildeBold size={15} aria-hidden="true" />
                </span>
                <label
                  htmlFor={`terminal-${activeStep.key}`}
                  className="shrink-0"
                >
                  {activeStep.label}
                </label>
                <input
                  id={`terminal-${activeStep.key}`}
                  type={activeStep.type}
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    if (validationError) setValidationError("");
                  }}
                  enterKeyHint={
                    currentStepIndex < TERMINAL_STEPS.length - 1
                      ? "next"
                      : "done"
                  }
                  className="bg-transparent border-none outline-none text-green ml-2 flex-1 min-w-[140px]"
                  ref={inputRef}
                  autoFocus={currentStepIndex > 0}
                />
                <button
                  type="submit"
                  aria-label="Submit step"
                  className="sm:hidden text-xs px-2 py-0.5 rounded bg-neutral-800 text-green border border-green/40"
                >
                  Enter ↵
                </button>
              </div>
              {validationError && (
                <p className="text-red-400 text-sm mt-1">{validationError}</p>
              )}
            </form>
          )}

          {showSummary && (
            <div>
              <p>Beautiful! Here is what we&apos;ve got:</p>
              <div>
                <p>
                  <span className="text-blue-500">name:</span>
                  {history[0]}{" "}
                </p>
                <p>
                  <span className="text-blue-500">email:</span>
                  {history[1]}{" "}
                </p>
                <p>
                  <span className="text-blue-500">description:</span>
                  {history[2]}{" "}
                </p>
              </div>

              {submitStatus === "sent" ? (
                <div className="mt-2" role="status" aria-live="polite">
                  <p className="text-green">
                    Message sent! Thank you for reaching out.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-2 bg-white text-black rounded-lg px-2 py-1 hover:bg-neutral-200 transition-colors"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <>
                  <p>Looks good?</p>
                  {submitStatus === "error" && (
                    <div className="text-red-400 text-sm mt-1 space-y-1" role="alert" aria-live="polite">
                      <p>
                        {submitError ||
                          "Failed to send message. Please try again."}
                      </p>
                      <p className="text-xs text-neutral-300">
                        Or email directly at{" "}
                        <a
                          href={`mailto:${CONTACT_EMAIL}`}
                          className="underline text-green hover:text-green-400"
                        >
                          {CONTACT_EMAIL}
                        </a>
                      </p>
                    </div>
                  )}
                  <div className="flex flex-row gap-3 mt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="bg-white text-black rounded-lg px-2 py-1"
                    >
                      Restart
                    </button>
                    <motion.button
                      type="button"
                      onClick={handleSubmit}
                      disabled={submitStatus === "sending"}
                      className="bg-green text-black font-semibold rounded-lg py-1 px-2 hover:bg-green-400 transition-colors disabled:opacity-60"
                    >
                      {submitStatus === "sending" ? "Sending..." : "Send it!"}
                    </motion.button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
