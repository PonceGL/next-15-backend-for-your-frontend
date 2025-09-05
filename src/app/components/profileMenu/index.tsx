"use client";

import { logout } from "@/actions/auth";
import { User } from "@/types/auth";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface Props {
  user: User | null;
}

export function ProfileMenu({ user }: Props) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  return (
    <div className="flex items-center md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse relative">
      <button
        type="button"
        className="flex text-sm bg-gray-800 rounded-full md:me-0 focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600"
        id="user-menu-button"
        aria-expanded="false"
        data-dropdown-toggle="user-dropdown"
        data-dropdown-placement="bottom"
        onClick={() => {
          setIsOpen(!isOpen);
        }}
      >
        <span className="sr-only">Open user menu</span>
        <Image
          src="https://flowbite.com/docs/images/people/profile-picture-3.jpg"
          alt="user photo"
          className="w-8 h-8 rounded-full"
          width={32}
          height={32}
        />
      </button>
      <div
        className={`z-50 my-4 text-base list-none bg-white divide-y divide-gray-100 rounded-lg shadow-sm absolute top-6 right-0 dark:bg-gray-700 dark:divide-gray-600 ${
          !isOpen ? "hidden" : "flex"
        }`}
      >
        <ul className="w-fit p-2" aria-labelledby="user-menu-button">
          <li>
            <span className="block text-sm text-gray-900 dark:text-white">
              {user?.name}
            </span>
          </li>
          <li>
            <span className="block text-sm  text-gray-500 truncate dark:text-gray-400">
              {user?.email}
            </span>
          </li>
          <li>
            <Link
              href="/dashboard"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              href="#"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
            >
              Settings
            </Link>
          </li>
          <li>
            <button
              onClick={logout}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
            >
              Sign out
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}
