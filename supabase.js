import { createClient } from '@supabase/supabase-js'

// استخدم ANON PUBLIC KEY فقط
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL'
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'YOUR_ANON_KEY'

let supabase

export const initSupabase = async () => {
  try {
    supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    
    // اختبار الاتصال
    const { error } = await supabase.auth.getSession()
    if (error) console.warn('Supabase connection warning:', error)
    
    return supabase
  } catch (error) {
    console.error('Supabase initialization error:', error)
    throw error
  }
}

export const getSupabase = () => supabase

// Authentication functions
export const loginWithOTP = async (phone, fullName) => {
  try {
    // Check if user exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('*')
      .eq('phone', phone)
      .single()

    if (existingUser) {
      return { user: existingUser, isNewUser: false }
    }

    // Create new user
    const { data: newUser, error } = await supabase
      .from('users')
      .insert([{
        full_name: fullName,
        phone: phone,
        created_at: new Date()
      }])
      .select()

    if (error) throw error
    return { user: newUser[0], isNewUser: true }
  } catch (error) {
    console.error('Login error:', error)
    throw error
  }
}

export const getCurrentUser = async () => {
  try {
    const userId = localStorage.getItem('userId')
    if (!userId) return null

    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) return null
    return user
  } catch (error) {
    console.error('Get current user error:', error)
    return null
  }
}

export const logout = () => {
  localStorage.removeItem('userId')
  localStorage.removeItem('userPhone')
}

// Products functions
export const getProducts = async (category = null) => {
  try {
    let query = supabase.from('products').select('*')
    
    if (category) {
      query = query.eq('category', category)
    }
    
    const { data, error } = await query.order('created_at', { ascending: false })
    if (error) throw error
    return data
  } catch (error) {
    console.error('Get products error:', error)
    return []
  }
}

export const getFeaturedProducts = async () => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('is_featured', true)
      .order('created_at', { ascending: false })
      .limit(6)

    if (error) throw error
    return data
  } catch (error) {
    console.error('Get featured products error:', error)
    return []
  }
}

export const createProduct = async (product) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .insert([product])
      .select()

    if (error) throw error
    return data[0]
  } catch (error) {
    console.error('Create product error:', error)
    throw error
  }
}

export const updateProduct = async (id, updates) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .update(updates)
      .eq('id', id)
      .select()

    if (error) throw error
    return data[0]
  } catch (error) {
    console.error('Update product error:', error)
    throw error
  }
}

export const deleteProduct = async (id) => {
  try {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id)

    if (error) throw error
    return true
  } catch (error) {
    console.error('Delete product error:', error)
    throw error
  }
}

// Orders functions
export const createOrder = async (userId, total) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .insert([{
        user_id: userId,
        total: total,
        status: 'new',
        created_at: new Date()
      }])
      .select()

    if (error) throw error
    return data[0]
  } catch (error) {
    console.error('Create order error:', error)
    throw error
  }
}

export const getOrders = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  } catch (error) {
    console.error('Get orders error:', error)
    return []
  }
}

export const getAllOrders = async () => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  } catch (error) {
    console.error('Get all orders error:', error)
    return []
  }
}

export const updateOrder = async (id, updates) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .update(updates)
      .eq('id', id)
      .select()

    if (error) throw error
    return data[0]
  } catch (error) {
    console.error('Update order error:', error)
    throw error
  }
}

// Settings functions
export const getSettings = async () => {
  try {
    const { data, error } = await supabase
      .from('settings')
      .select('*')
      .limit(1)
      .single()

    if (error && error.code !== 'PGRST116') throw error
    return data || {}
  } catch (error) {
    console.error('Get settings error:', error)
    return {}
  }
}

export const updateSettings = async (settings) => {
  try {
    const existing = await getSettings()
    
    if (existing?.id) {
      const { data, error } = await supabase
        .from('settings')
        .update(settings)
        .eq('id', existing.id)
        .select()

      if (error) throw error
      return data[0]
    } else {
      const { data, error } = await supabase
        .from('settings')
        .insert([settings])
        .select()

      if (error) throw error
      return data[0]
    }
  } catch (error) {
    console.error('Update settings error:', error)
    throw error
  }
}

// Banners functions
export const getBanners = async () => {
  try {
    const { data, error } = await supabase
      .from('banners')
      .select('*')
      .order('order', { ascending: true })

    if (error) throw error
    return data
  } catch (error) {
    console.error('Get banners error:', error)
    return []
  }
}

export const createBanner = async (banner) => {
  try {
    const { data, error } = await supabase
      .from('banners')
      .insert([banner])
      .select()

    if (error) throw error
    return data[0]
  } catch (error) {
    console.error('Create banner error:', error)
    throw error
  }
}

export const updateBanner = async (id, updates) => {
  try {
    const { data, error } = await supabase
      .from('banners')
      .update(updates)
      .eq('id', id)
      .select()

    if (error) throw error
    return data[0]
  } catch (error) {
    console.error('Update banner error:', error)
    throw error
  }
}

export const deleteBanner = async (id) => {
  try {
    const { error } = await supabase
      .from('banners')
      .delete()
      .eq('id', id)

    if (error) throw error
    return true
  } catch (error) {
    console.error('Delete banner error:', error)
    throw error
  }
}

// Upload file to Supabase Storage
export const uploadFile = async (bucket, path, file) => {
  try {
    const { data, error } = await supabase
      .storage
      .from(bucket)
      .upload(path, file, { upsert: true })

    if (error) throw error
    
    const { data: { publicUrl } } = supabase
      .storage
      .from(bucket)
      .getPublicUrl(path)

    return publicUrl
  } catch (error) {
    console.error('Upload file error:', error)
    throw error
  }
}

export default supabase
