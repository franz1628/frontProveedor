"use client";

import * as React from "react";
import { Button, Typography, Stack, Modal, Box } from "@mui/material";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";


interface ErrorModalProps {
  open: boolean;
  message: string;
  onClose: () => void;
}

export default function ErrorModal({ open, message, onClose }: ErrorModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="Error" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

      <Stack alignItems="center" spacing={2} textAlign="center" mt={1}>
        <Box sx={{ p: 4, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 24, width: 400 }}>
            <ErrorOutlineIcon color="error" sx={{ fontSize: 50 }} />

            <Typography variant="body1" color="text.primary">
            {message}
            </Typography>

            <Button
            variant="contained"
            color="error"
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
