// import { submit } from '@/lib/submit'

// import { NextResponse } from "next/server";
import { Character } from "../../types/character";

async function fetchData() {
  try {
    const response = await fetch('https://rickandmortyapi.com/api/character/3569');
    if (!response.ok) {
      return new Response(`HTTP error! status: ${response.status}`, { status: 404 });
    }
    const data: Character = await response.json();
    return Response.json({
      data,
      status: 200
    })
  } catch (error) {
    console.log('====================================');
    console.error('Error fetching data:', error);
    console.log('====================================');
    return new Response('Error fetching data:', { status: 500 }); // Handle network errors or parsing issues
    
  }
}
 
export async function GET() {
  const result = await fetchData();
  return result;
}