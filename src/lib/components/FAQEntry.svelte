<script lang="ts">
    const { title, content } = $props();
</script>

<style>
    summary {
        cursor: pointer;
    }
</style>

<details class="bg-(--color-primary) dark:bg-(--color-primary-dark) full-w p-3 rounded-3xl">
    <summary class="font-bold">{ title }</summary>

    <div class="mt-1 flex flex-col gap-1">
        <hr class="border-0 h-[2px] bg-white rounded-full">
        <p>{ content }</p>
    </div>
</details>