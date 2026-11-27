<template>
    <div class='flex-1 bg-primary'>
        <Header/>

        <div class='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-2.5 px-4 pt-10 pb-8'>
            <CarteCreation/>

            <CarteCatalogue>
                <template #titre>Christmas 2024</template>
                <Badge>Sneakers</Badge>
                <Badge>boots</Badge>
                <template #date>12.27.2024</template>
                <template #produits>254</template>
            </CarteCatalogue>

            <CarteCatalogue>
                <template #titre>A very big title for a catalog with many thing</template>
                <Badge>Sneakers</Badge>
                <Badge>boots</Badge>
                <Badge>Belt</Badge>
                <Badge>Socks</Badge>
                <Badge>+3</Badge>
                <template #date>12.27.2024</template>
                <template #produits>254</template>
            </CarteCatalogue>
        </div>
    </div>
</template>
