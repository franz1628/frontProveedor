"use client";

import * as React from "react";
import { Button, Typography, Stack, Modal, Box } from "@mui/material";
import { CheckCircleOutlineOutlined } from "@mui/icons-material";



interface ExitoModalProps {
  open: boolean;
  message: string;
  onClose: () => void;
}

export default function ExitoModal({ open, message, onClose }: ExitoModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="Éxito" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

      <Stack alignItems="center" spacing={2} textAlign="center" mt={1}>
        <Box sx={{ p: 4, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 24, width: 400 }}>
            <CheckCircleOutlineOutlined color="success" sx={{ fontSize: 50 }} />
            <Typography variant="body1" color="text.primary">
            {message}
            </Typography>

            <Button
            variant="contained"
            color="success"
            sx={{ mt: 2 }}
            onClick={onClose}
            >
            Cerrar
            </Button>
        </Box>
      </Stack>
    </Modal>
  );
}
