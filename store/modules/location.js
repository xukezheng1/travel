import  QQMapWX from "@/static/qqmap-wx-jssdk1.1/qqmap-wx-jssdk.js"
import { defineStore } from 'pinia';

export const useLocationStore = defineStore('location', {
    state: () => ({
        location: null,
        locationType: 'current'
    })
})