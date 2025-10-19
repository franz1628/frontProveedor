'use client';
import ErrorModal from "@/components/ui/ErrorModal";
import ExitoModal from "@/components/ui/ExitoModal";
import Header from "@/components/ui/Header";
import ListProveedor from "@/features/proveedor/components/list";
import { agregarProveedor, getProveedores,eliminarProveedor, editarProveedor } from "@/features/proveedor/services/proveedor.api";
import { emptyProveedor, Proveedor } from "@/types/proveedor.type";
import { Add, Cancel, Print, Save } from "@mui/icons-material";
import { Box, Button, Modal, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function ProveedorPage() {
    const [proveedores, setProveedores] = useState([]);
    const [openModal, setOpenModal] = useState(false);
    const [openModalExito, setOpenModalExito] = useState(false);
    const [openModalError, setOpenModalError] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [total, setTotal] = useState(0);

    const [model,setModel] = useState<Proveedor>(emptyProveedor);

    useEffect(() => {
        const fetchProveedores = async () => {
            const data = await getProveedores(page, limit);
            setProveedores(data.items);
            setTotal(data.pageInfo.totalItems);
        };

        fetchProveedores();
    }, [page, limit]);

    const handlePageChange = (newPage: number, newLimit: number) => {
        setPage(newPage);
        setLimit(newLimit);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        //validacion
        if (!model.nombre || !model.razonSocial || !model.direccion) {
            setErrorMessage('Todos los campos son obligatorios');
            setOpenModalError(true);
            return;
        }

        if (model.id) {// Editar proveedor existente
            try {
                await editarProveedor(model.id, model);
                setOpenModal(false);
                // Recargar la página actual
                const data = await getProveedores(page, limit);
                setProveedores(data.items);
                setTotal(data.pageInfo.totalItems);
                setOpenModalExito(true);
                setModel(emptyProveedor); // Reiniciar el modelo
            } catch (error:Error | any) {
                setOpenModalError(true);
                setErrorMessage(error.message || 'Error desconocido');
            }
        } else { // Agregar nuevo proveedor
            try {
                await agregarProveedor(model);
                setOpenModal(false);
                // Recargar la página actual
                const data = await getProveedores(page, limit);
                setProveedores(data.items);
                setTotal(data.pageInfo.totalItems);
                setOpenModalExito(true);
                setModel(emptyProveedor); // Reiniciar el modelo
            } catch (error:Error | any) {
                setOpenModalError(true);
                setErrorMessage(error.message || 'Error desconocido');
            }
        }

        
    };

    const handleEdit = (model: Proveedor) => {
        setModel(model);
        setOpenModal(true);
    }

    const handleDelete = (id: string) => {
        Swal.fire({
            title: '¿Estás seguro?',
            text: "Esta acción no se puede deshacer.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await eliminarProveedor(id);
                    // Recargar la página actual
                    const data = await getProveedores(page, limit);
                    setProveedores(data.items);
                    setTotal(data.pageInfo.totalItems);
                    Swal.fire('Eliminado!', 'El proveedor ha sido eliminado.', 'success');
                } catch (error: Error | any) {
                    Swal.fire('Error', error.message || 'Error desconocido', 'error');
                }
            }
        });
    }

    return (
        <>
            <Header />
            
            <Typography variant="h6" sx={{ m: 2, fontWeight: 'bold', textAlign: 'center', mt: 4 , color: 'primary.main' }}>
                Administración de Proveedores
            </Typography>
            <Box sx={{ height: 20, textAlign: "right", m: 2 }}>
                <Button variant="contained" color="primary" startIcon={<Add />} onClick={() => setOpenModal(true)}>
                    Agregar Proveedor
                </Button>
                <Button variant="outlined" color="secondary" sx={{ ml: 2 }} startIcon={<Print />} onClick={() => window.print()}>
                    Imprimir
                </Button>
            </Box>

            <ListProveedor 
                models={proveedores} 
                onEdit={handleEdit} 
                onDelete={handleDelete} 
                page={page} 
                limit={limit} 
                total={total}
                onPageChange={handlePageChange}
            />

            <Modal open={openModal} onClose={() => setOpenModal(false)} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Box sx={{ p: 4, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 24, width: 400 }}>
                {
                    model.id ? (
                        <Typography variant="h6">Editar Proveedor</Typography>
                    ) : (
                        <Typography variant="h6">Agregar Proveedor</Typography>
                    )
                }
               
                <form onSubmit={handleSubmit}>
                  <TextField label="Nombre" fullWidth margin="normal" value={model.nombre} onChange={(e) => setModel({ ...model, nombre: e.target.value })} />
                  <TextField label="Razón Social" fullWidth margin="normal" value={model.razonSocial} onChange={(e) => setModel({ ...model, razonSocial: e.target.value })} />
                  <TextField label="Dirección" fullWidth margin="normal" value={model.direccion} onChange={(e) => setModel({ ...model, direccion: e.target.value })} />
                  <Box sx={{ mt: 2 }}>
                    <Button variant="contained" color="primary" type="submit" startIcon={<Save />}>
                      Guardar
                    </Button>
                    <Button variant="outlined" color="secondary" sx={{ ml: 2 }} startIcon={<Cancel />} onClick={() => setOpenModal(false)}>
                      Cancelar
                    </Button>
                  </Box>
                </form>
              </Box>
            </Modal>

            <ExitoModal open={openModalExito} message={model.id ? "Proveedor editado con éxito" : "Proveedor agregado con éxito"} onClose={() => setOpenModalExito(false)} />

            <ErrorModal  open={openModalError} message={errorMessage} onClose={() => setOpenModalError(false)} />
        </>
    );
}
