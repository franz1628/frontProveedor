'use client';
import CardHome from "@/features/home/components/CardHome";
import { getVersion } from "@/features/proveedor/services/version.api";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";


export default function HomePage() {
    const [showCard, setShowCard] = useState(true);
    const [version, setVersion] = useState('');
    const router = useRouter();

    useEffect(() => {
        const fetchVersion = async () => {
            const version = await getVersion();
            setVersion(version.version);
        };
        fetchVersion();
    }, []);

    const handleCardClose = () => {
        router.push("/proveedor");
    };

    return (
        <>
        {showCard && <CardHome onClose={handleCardClose} version={version}/>}
        </>
    );
}
