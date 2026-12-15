import '../css/output.css'
import Alpine from 'alpinejs'
import { dashboard } from './dashboard.js'

Alpine.data('dashboard', dashboard)
window.Alpine = Alpine
Alpine.start()
