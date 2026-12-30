import Link from 'next/link'

export default function NotFound() {
    return (
        <div style={{ textAlign: 'center', padding: '50px' }}>
            <h1 style={{ fontSize: '1.17em' }}>Couldn't find what you were looking for. Sorry about that!</h1>
            <Link href="/" style={{ color: 'green', textDecoration: 'underline' }}>
                Return to Home
            </Link>
        </div>
    );
}