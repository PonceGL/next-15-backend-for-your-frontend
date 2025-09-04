"use client";
import { sendGAEvent } from "@next/third-parties/google";

export function EventButton() {
  const handleClick = () => {
    sendGAEvent('event', 'button_click', {
        category: 'engagement',
        label: 'test_button',
        user_name: 'test_user',
        date: new Date().toISOString()
      });

  };

  return (
    <div>
      <button
        onClick={handleClick}
        className="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-white rounded-lg bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900"
      >
        Send Event
      </button>
    </div>
  );
}
