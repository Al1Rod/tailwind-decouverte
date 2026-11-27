<template>
    <div class='bg-white border border-grisBordure rounded-lg p-2.5 min-h-42 flex flex-col gap-3'>
        <div class='flex-1 flex items-center gap-2'>
            <h4 class='flex-1 text-lg font-semibold text-black'>
                <slot name='titre'/>
            </h4>
            <button class='p-3 rounded-full'>
                <img src='/icons/more-horizontal.svg' alt='Options' class='w-4 h-4'>
            </button>
        </div>

        <div class='flex flex-col gap-3'>
            <div class='flex flex-wrap gap-2'>
                <slot/>
            </div>
            <div>
                <p class='py-1 text-xs text-grey'>Created on <slot name='date'/></p>
                <p class='py-1 text-xs font-medium text-autreNoir'><slot name='produits'/> products</p>
            </div>
        </div>
    </div>
</template>
