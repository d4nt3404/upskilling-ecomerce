import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <Container>
      <Typography variant="h1" component="h1" gutterBottom>
        Welcome to Upskilling Ecommerce
      </Typography>
      <Typography variant="h1" component="h1" gutterBottom>
        Arquitectura primero, Features después.
      </Typography>
    </Container>
  );
}
