'use client';
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Menu() {
    const router = useRouter();

    const handleLogout = async () => {
        await fetch('/api/logout', { method: 'POST' });
        router.push('/login');
    };

    return (
        <div className="container mt-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="mb-0">Menu</h2>
                <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
                    Cerrar sesión
                </button>
            </div>
            <div className="list-group">
                <Link href="/technical/challenge-one" className="list-group-item list-group-item-action">
                    Technical One
                </Link>
                <Link href="/technical/challenge-two" className="list-group-item list-group-item-action">
                    Technical Two
                </Link>
            </div>
        </div>
    );
}
