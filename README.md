This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).
## Cómo ejecutar el proyecto del parcial

1. Ejecutar la imagen de docker suministrada para el parcial, esto generará un API REST en http://127.0.0.1:8080/api/authors del cual consumiremos la data
2. Ubicados en el root de este repositorio, por consola ejecutamos ```npm run dev``` esto expondrá nuestra página web en http://localhost:3000\authors

3. Entramos a http://localhost:3000\authors deberíamos ver lo siguiente:

![alt text](image.png)

4. En este caso podemos interactuar directamente con la aplicación.

5. Para ejecutar las pruebas, nos paramos en el root del repositorio y ejecutamos ```npm test```, deberíamos observar lo siguiente: 

![alt text](image-1.png)


## Estrategia de persistencia de datos

En el proyecto, el estado de los autores es manejado usando el Api de contexto de react. En la ruta .\src\context\AuthorContext AuthorContext es creado para mantener el estado y todas las funciones relacionadas con autores se encuentran ahí. El componente AuthorProvider es la que permite que cualquier componente pueda acceder al estado de autores y a todas sus funciones relacionadas. Manteniendo consistencia entre rutas

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
