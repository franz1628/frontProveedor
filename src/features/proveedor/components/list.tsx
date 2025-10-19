"use client";
import { Proveedor } from "@/types/proveedor.type";
import { Delete, Edit } from "@mui/icons-material";
import {
    Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";
interface ListProveedorProps {
  models: Proveedor[];
  onEdit: (model: Proveedor) => void;
  onDelete: (id: string) => void;
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number, limit: number) => void;
}
export default function ListProveedor({ models, onEdit, onDelete, page, limit, total, onPageChange }: ListProveedorProps) {

  const handleChangePage = (event: unknown, newPage: number) => {
    onPageChange(newPage + 1, limit); // +1 porque TablePagination usa índice 0, pero la API de Gaspi usa página 1
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newLimit = parseInt(event.target.value, 10);
    onPageChange(1, newLimit); // Reiniciar a la página 1 cuando cambie el límite
  };

  const handleEdit = (model: Proveedor) => {
   onEdit(model);
  }

  const handleDelete = (id: string) => {
    onDelete(id);
  }

  return (
    <Paper sx={{ width: "100%", overflow: "hidden", p: 2 }}>
      

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f0f0f0" }}>
              <TableCell sx={{ fontWeight: "bold", border: "1px solid #ccc" }}>ID</TableCell>
              <TableCell sx={{ fontWeight: "bold", border: "1px solid #ccc" }}>Nombre</TableCell>
              <TableCell sx={{ fontWeight: "bold", border: "1px solid #ccc" }}>Razon Social</TableCell>
              <TableCell sx={{ fontWeight: "bold", border: "1px solid #ccc" }}>Dirección</TableCell>
              <TableCell sx={{ fontWeight: "bold", border: "1px solid #ccc" }}>Acción</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {models.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell sx={{ border: "1px solid #ddd" }}>{row.id}</TableCell>
                  <TableCell sx={{ border: "1px solid #ddd" }}>{row.nombre}</TableCell>
                  <TableCell sx={{ border: "1px solid #ddd" }}>{row.razonSocial}</TableCell>
                  <TableCell sx={{ border: "1px solid #ddd" }}>{row.direccion}</TableCell>
                  <TableCell sx={{ border: "1px solid #ddd" }}>
                    <Button variant="outlined" color="primary" onClick={() => handleEdit(row)} startIcon={<Edit />}>
                      Editar
                    </Button>
                    <Button variant="outlined" color="error" onClick={() => handleDelete(row.id)} startIcon={<Delete />}>
                      Eliminar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={total}
        page={page - 1} // -1 porque TablePagination usa índice 0, pero la API de back de Gaspi usa página 1
        rowsPerPage={limit}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Paper>
  );
}
