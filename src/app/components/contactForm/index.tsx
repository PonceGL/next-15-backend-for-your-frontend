"use client";

import { useActionState } from "react";
import { submitContactForm } from "@/actions/contact";
import { CONTACT_FORM_FIELDS } from "@/lib/constants";

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContactForm, undefined);

  return (
    <section className="bg-white dark:bg-gray-900">
      <div className="py-8 lg:py-16 px-4 mx-auto max-w-screen-md">
        <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-center text-gray-900 dark:text-white">
          Contact Us
        </h2>
        <p className="mb-8 lg:mb-16 font-light text-center text-gray-500 dark:text-gray-400 sm:text-xl">
          Got a technical issue? Want to send feedback about a beta feature?
          Need details about our Business plan? Let us know.
        </p>
        <form action={action} className="space-y-8">
          {state?.error && (
            <div className="mb-4 p-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-red-800/50 dark:text-red-400">
              {state.error}
            </div>
          )}
          
          {state?.success && (
            <div className="mb-4 p-4 text-sm text-green-800 rounded-lg bg-green-50 dark:bg-green-800/50 dark:text-green-400">
              {state.message}
            </div>
          )}

          <div>
            <label
              htmlFor={CONTACT_FORM_FIELDS.NAME}
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-300"
            >
              Your Name
            </label>
            <input
              type="text"
              id={CONTACT_FORM_FIELDS.NAME}
              name={CONTACT_FORM_FIELDS.NAME}
              className="block p-3 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 shadow-sm focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light"
              placeholder="Your name"
              required
            />
          </div>

          <div>
            <label
              htmlFor={CONTACT_FORM_FIELDS.EMAIL}
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-300"
            >
              Your email
            </label>
            <input
              type="email"
              id={CONTACT_FORM_FIELDS.EMAIL}
              name={CONTACT_FORM_FIELDS.EMAIL}
              className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light"
              placeholder="name@flowbite.com"
              required
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor={CONTACT_FORM_FIELDS.MESSAGE}
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-400"
            >
              Your message
            </label>
            <textarea
              id={CONTACT_FORM_FIELDS.MESSAGE}
              name={CONTACT_FORM_FIELDS.MESSAGE}
              className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg shadow-sm border border-gray-300 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
              placeholder="Leave a comment..."
              required
            ></textarea>
          </div>
          <button
            type="submit"
            disabled={pending}
            className="font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center focus:ring-4 focus:outline-none focus:ring-blue-300 text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {pending ? "Enviando..." : "Send message"}
          </button>
        </form>
      </div>
    </section>
  );
}
