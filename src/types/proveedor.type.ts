interface Proveedor {
    id: string;
    nombre: string;
    razonSocial: string;
    direccion: string;
}

export const emptyProveedor: Proveedor = {
    id: '',
    nombre: '',
    razonSocial: '',
    direccion: ''
};


export type { Proveedor };