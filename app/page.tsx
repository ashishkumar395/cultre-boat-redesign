import { redirect } from 'next/navigation';

// The site opens on the Design page.
export default function Home() {
  redirect('/design');
}
