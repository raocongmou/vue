<script setup>
  import { ref } from 'vue'
  import SmartDescriptionsForm from './components/SmartDescriptionsForm.vue' // 路径按实际调整

  const formData = ref({
    name: '',
    age: null,
    gender: '',
    birthday: '',
    agree: false,
  })

  const formSchema = [
    {
      prop: 'name',
      label: '姓名',
      type: 'input',
      attrs: { placeholder: '请输入姓名' },
    },
    { prop: 'age', label: '年龄', type: 'number' },
    {
      prop: 'gender',
      label: '性别',
      type: 'radio',
      options: [
        { label: '男', value: 'male' },
        { label: '女', value: 'female' },
      ],
    },
    {
      prop: 'birthday',
      label: '生日',
      type: 'date',
      attrs: { type: 'date', placeholder: '请选择生日' },
    },
    {
      prop: 'agree',
      label: '是否同意',
      type: 'switch',
      span: 8,
    },
  ]

  const rules = {
    // name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
    // age: [
    //   {
    //     type: 'number',
    //     required: true,
    //     message: '请输入年龄',
    //     trigger: 'blur',
    //   },
    // ],
    // gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  }

  function handleSubmit(data) {
    console.log('表单提交数据：', data)
  }
</script>

<template>
  <div style="padding: 20px">
    <SmartDescriptionsForm
      v-model="formData"
      :schema="formSchema"
      :rules="rules"
      title="用户信息"
      :column="4"
      @submit="handleSubmit"
    />
  </div>
</template>
