'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {  sendGAEvent } from '@next/third-parties/google';

export default function LoginPage() {
  const [error, setError] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const router = useRouter();

  // Credenciales de ejemplo
  const EXAMPLE_EMAIL = 'admin@ejemplo.com';
  const EXAMPLE_PASSWORD = 'password123';

  // Validar si el formulario está completo
  const isFormValid = email.trim() !== '' && password.trim() !== '';

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevenir el comportamiento por defecto
    
    // Validar credenciales
    if (email === EXAMPLE_EMAIL && password === EXAMPLE_PASSWORD) {
      // Función de éxito - navegar al panel de administración
      setError('');
      sendGAEvent('event', 'form_submit', {
        form_name: 'admin_login',
        email: email,
        status: 'success'
      });
      router.push('/admin');
    } else {
      const errorMessage = 'Credenciales incorrectas';
      setError(errorMessage);
      sendGAEvent('event', 'form_submit', {
        form_name: 'admin_login',
        email: email,
        password: password,
        status: 'error'
      });
    }
  };

  return (
    <main className="w-full p-5">
      <h1 className="font-bold text-2xl">Login Page</h1>
      <section>
        <form className="max-w-sm mx-auto" onSubmit={handleSubmit}>
          {error && (
            <div className="mb-4 p-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-red-800/50 dark:text-red-400">
              {error}
            </div>
          )}
          
          <div className="mb-5">
            <label
              htmlFor="email"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Your email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Tu correo electrónico"
              required
            />
          </div>
          <div className="mb-5">
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Your password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Tu contraseña"
              required
            />
          </div>
          <div className="flex items-start mb-5">
            <div className="flex items-center h-5">
              <input
                id="remember"
                type="checkbox"
                value=""
                className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800"
              />
            </div>
            <label
              htmlFor="remember"
              className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
            >
              Remember me
            </label>
          </div>
          <button
            type="submit"
            disabled={!isFormValid}
            className={`font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center focus:ring-4 focus:outline-none focus:ring-blue-300 ${
              isFormValid
                ? 'text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800'
                : 'text-gray-400 bg-gray-300 cursor-not-allowed dark:bg-gray-600 dark:text-gray-500'
            }`}
          >
            Submit
          </button>
        </form>
      </section>
    </main>
  );
}
