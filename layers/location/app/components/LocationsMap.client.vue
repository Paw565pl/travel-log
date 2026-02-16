<script lang="ts" setup>
import { CENTER_POLAND_LOCATION } from "@@/layers/location/app/constants/map";

const colorMode = useColorMode();

const lightStyle = "https://tiles.openfreemap.org/styles/liberty";
const darkStyle = "/styles/map-dark.json";
const style = computed(() => (colorMode.value === "dark" ? darkStyle : lightStyle));

const zoom = 4;
</script>

<template>
  <MglMap height="40rem" :map-style="style" :center="CENTER_POLAND_LOCATION" :zoom="zoom">
    <MglNavigationControl />
  </MglMap>
</template>
