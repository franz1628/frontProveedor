
import { MoreVertRounded } from "@mui/icons-material";
import { Box, Button, Card, CardContent, Divider, IconButton, Typography } from "@mui/material";
interface CardHomeProps {
    onClose: () => void;
    version: string;
}
export default function CardHome({ onClose, version }: CardHomeProps) {

    const handleClose = () => {
        onClose();
    };

    return (
        <Box
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Card
        elevation={3}
        sx={{
          width: 400,
          borderRadius: 3,
          overflow: "hidden",
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            bgcolor: "#fafafa",
            px: 2,
            py: 1,
          }}
        >
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 500, color: "text.secondary" }}
          >
            e-Commerce Gapsi
          </Typography>
          <IconButton size="small">
            <MoreVertRounded fontSize="small" />
          </IconButton>
        </Box>

        <CardContent>
          <Box sx={{ my: 3, 
            borderRadius: "50%",
            border: "2px solid #0098DA",
            width: 100,
            height: 100,

            mx: "auto",}}>
            <Box sx={{ mb: 2 }}>
                <Box
                    component="img"
                    src="logo.png"
                    alt="Logo Gapsi"
                    sx={{
                        margin: "0 auto",
                        paddingTop: 2,
                        display: "block",
                        mb: 2,
                        mt: 2,
                        width: 90,
                    }}
                />
            </Box>
            
            
          </Box>

            <Typography variant="h6" color="text.primary" gutterBottom>
              Bienvenido Candidato 01
            </Typography>

            <Button
              variant="contained"
              sx={{
                mt: 2,
                bgcolor: "#0098DA",
                "&:hover": { bgcolor: "#007BB0" },
                px: 5,
              }}
              onClick={handleClose}
            >
              Continuar
            </Button>
        </CardContent>

        <Divider />

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            px: 2,
            py: 0.5,
            bgcolor: "#fff",
          }}
        >
          <Typography variant="caption" color="text.secondary">
            versión {version}
          </Typography>
        </Box>
      </Card>
    </Box>
    );
}